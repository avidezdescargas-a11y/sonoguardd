#include <math.h>
const int SENSOR=A0, VERDE=8, AMARILLO=9, ROJO=10;
const float SENSIBILIDAD=0.40, FILTRO=0.25;
const float AVISO_DIGITAL=-25, LIMITE_DIGITAL=-12, AVISO_SPL=80, LIMITE_SPL=90;
const bool CALIBRADO=false;
const float OFFSET=0;
const uint16_t N=512;
uint16_t muestras[N];
float ruidoBase=0, nivelFiltrado=0;
float medirRMS(){
  uint32_t siguiente=micros(), suma=0, cuadrados=0;
  for(uint16_t i=0;i<N;i++){
    while((int32_t)(micros()-siguiente)<0){}
    uint16_t x=analogRead(SENSOR); muestras[i]=x;
    suma+=x; cuadrados+=(uint32_t)x*x; siguiente+=125;
  }
  float media=(float)suma/N;
  return sqrt(max(0.0f,(float)cuadrados/N-media*media))/512.0f;
}
void setup(){
  pinMode(SENSOR,INPUT); pinMode(VERDE,OUTPUT); pinMode(AMARILLO,OUTPUT); pinMode(ROJO,OUTPUT);
  Serial.begin(115200); digitalWrite(AMARILLO,HIGH);
  for(int i=0;i<46;i++)ruidoBase+=medirRMS();
  ruidoBase/=46; digitalWrite(AMARILLO,LOW); digitalWrite(VERDE,HIGH);
}
void loop(){
  float rms=medirRMS();
  rms=sqrt(max(0.0f,rms*rms-ruidoBase*ruidoBase))*SENSIBILIDAD;
  nivelFiltrado=FILTRO*rms+(1-FILTRO)*nivelFiltrado;
  float db=constrain(20.0f*log10(max(nivelFiltrado,0.00001f)),-100.0f,0.0f);
  db=round(db*100)/100;
  float nivel=db+(CALIBRADO?OFFSET:0);
  bool rojo=nivel>=(CALIBRADO?LIMITE_SPL:LIMITE_DIGITAL);
  bool amarillo=!rojo&&(CALIBRADO?nivel>AVISO_SPL:nivel>=AVISO_DIGITAL);
  digitalWrite(VERDE,!rojo&&!amarillo); digitalWrite(AMARILLO,amarillo); digitalWrite(ROJO,rojo);
  // SGF: nivel y muestras ADC reales, 3 caracteres hex por muestra.
  Serial.print(F("SGF,")); Serial.print(db,2); Serial.print(',');
  const char hex[]="0123456789ABCDEF";
  for(uint16_t i=0;i<N;i++){
    uint16_t x=muestras[i]; char out[3]={hex[(x>>8)&15],hex[(x>>4)&15],hex[x&15]};
    Serial.write((const uint8_t*)out,3);
  }
  Serial.println(); Serial.flush(); delay(20);
}

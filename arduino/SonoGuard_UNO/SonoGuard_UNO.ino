// Analog audio waveform sensor, A0. 115200 baud; SG,<relative dBFS>.
#include <math.h>
void setup(){ Serial.begin(115200); }
void loop(){
  unsigned long start=millis();
  unsigned long n=0; double sum=0, squares=0;
  while(millis()-start<230){
    int x=analogRead(A0); sum+=x; squares+=(double)x*x; n++;
  }
  double mean=sum/n;
  double variance=squares/n-mean*mean;
  double rms=sqrt(max(0.0,variance))/512.0;
  double db=20.0*log10(max(rms,0.00001));
  Serial.print("SG,"); Serial.println(constrain(db,-100.0,0.0),2);
  delay(20);
}

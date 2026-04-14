import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventsModule } from './module/events/events.module';
import { SeatsModule } from './module/seats/seats.module';
import { BookingsModule } from './module/bookings/bookings.module';
import { BookingService } from './module/booking/booking.service';

@Module({
  imports: [EventsModule, SeatsModule, BookingsModule],
  controllers: [AppController],
  providers: [AppService, BookingService],
})
export class AppModule {}

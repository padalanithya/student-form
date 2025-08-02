import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { StudentFormModule } from "./student-form/student-form-modulus";
import { PurchaseOrderModule } from "./purchase-order/purchase-order.module";


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'student1',
      autoLoadEntities: true, 
      synchronize: true,
      logging: true,
    }),
    StudentFormModule,
    PurchaseOrderModule
  ],
})
export class AppModule {}

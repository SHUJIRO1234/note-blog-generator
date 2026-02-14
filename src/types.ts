// 利用者情報の型定義
export interface User {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  pickupTime: string; // "09:00" 形式
  dropoffTime: string; // "16:00" 形式
  phoneNumber: string;
  notes: string;
  serviceDay: string[]; // ["月", "水", "金"]
  wheelchairUser: boolean; // 車いす利用者かどうか
}

// 車両情報の型定義
export interface Vehicle {
  id: string;
  name: string;
  capacity: number;
  driverName: string;
  licensePlate: string;
  wheelchairCapacity: number; // 車いす対応定員
}

// 送迎ルートの型定義
export interface Route {
  id: string;
  vehicleId: string;
  date: string;
  type: 'pickup' | 'dropoff';
  stops: RouteStop[];
  totalDistance: number; // km
  estimatedDuration: number; // 分
}

// ルートの停車地点
export interface RouteStop {
  userId: string;
  order: number;
  arrivalTime: string;
  departureTime: string;
  distance: number; // 前の地点からの距離(km)
  pinned?: boolean; // 順序を固定するかどうか
}

// 施設情報の型定義
export interface Facility {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  type: 'dayservice' | 'parking'; // デイサービス施設 or 駐車場
  isDefault: boolean; // デフォルトの起点かどうか
}

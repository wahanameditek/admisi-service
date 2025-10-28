import axios from "axios";
import { Context as Ctx } from "../middlewares/context.js";
import { CTX_TOKEN } from "../constant/context-constant.js";
import "dotenv/config";

const BASE_URL_ANTRIAN = process.env.BASE_URL_API_ANTRIAN || "http://192.168.1.77:7001/api/v3/antrian";
const API_KEY_ANTRIAN = process.env.API_KEY_ANTRIAN || "KalGen6eMdJmzLBgl1cgp6D68Q4XHRLIm8sry6ylJYZlH1x1cv";

const authInterceptor = (config) => {
  const token = Ctx.get(CTX_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

//* Buat No antrian admisi (ANTRIAN)
const generateNoAntrian = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/data-antrian/admisi-registration`,
  timeout: 10000,
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${Ctx.get(CTX_TOKEN)}`,
  },
});

generateNoAntrian.interceptors.request.use(authInterceptor);

//* Buat data Antrian Call (ANTRIAN)
const createAntrianCall = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/admisi-antrian`,
  timeout: 10000,
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${Ctx.get(CTX_TOKEN)}`,
  },
});

createAntrianCall.interceptors.request.use(authInterceptor);

//* Buat data Antrian Call (ANTRIAN)
const createAntrianCallMobile = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/mobile/admisi-antrian`,
  timeout: 10000,
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY_ANTRIAN,
  },
});

//* Get data Antrian Call (ANTRIAN)
const getAllAntrianCall = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/admisi-antrian`,
  timeout: 10000,
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${Ctx.get(CTX_TOKEN)}`,
  }
});

getAllAntrianCall.interceptors.request.use(authInterceptor);

//* Update status Antrian Call (ANTRIAN)
const updateAntrianCall = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/admisi-antrian`,
  timeout: 10000,
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${Ctx.get(CTX_TOKEN)}`,
  }
});

updateAntrianCall.interceptors.request.use(authInterceptor);

//* Jadwal Dokter (ANTRIAN)
const jadwalDokter = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/jadwal-dokter/all`,
  timeout: 10000,
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${Ctx.get(CTX_TOKEN)}`,
  },
});

jadwalDokter.interceptors.request.use(authInterceptor);

//* Jadwal Dokter Mobile (ANTRIAN)
const jadwalDokterMobile = axios.create({
  baseURL: `${BASE_URL_ANTRIAN}/mobile/jadwal-dokter/all`,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY_ANTRIAN,
  },
});

export { 
  generateNoAntrian, 
  jadwalDokter, 
  jadwalDokterMobile, 
  createAntrianCall,
  createAntrianCallMobile,
  getAllAntrianCall,
  updateAntrianCall,
};
import { axiosPrivate, ASSET_SERVICE_PORT } from './axiosInstance';

const ASSET_URL = `http://localhost:${ASSET_SERVICE_PORT}/api`;

export const getAllAssets = () => {
    return axiosPrivate.get(`${ASSET_URL}/asset-units`);
};

export const assignAsset = (unitId, employeeId, description = '') => {
    return axiosPrivate.post(`${ASSET_URL}/asset-units/${unitId}/assign`, {
        employeeId,
        description
    });
};

export const returnAsset = (unitId, description = '') => {
    return axiosPrivate.post(`${ASSET_URL}/asset-units/${unitId}/return`, null, {
        params: { description }
    });
};

// EMPLOYEE
// CREATE EMPLOYEE BARU
export const createEmployee = async (employeeData) => {
    return axiosPrivate.post(`${ASSET_URL}/employees`, employeeData);
};

// UPDATE EMPLOYEE
export const updateEmployee = async (id, employeeData) => {
    return axiosPrivate.put(`${ASSET_URL}/employees/${id}`, employeeData);
};

// GET ALL EMPLOYEES
export const getEmployees = async () => {
    return axiosPrivate.get(`${ASSET_URL}/employees`);
};

// GET ONE EMPLOYEE
export const getEmployeeById = async (id) => {
    return axiosPrivate.get(`${ASSET_URL}/employees/${id}`);
};

// DELETE EMPLOYEE
export const deleteEmployee = async (id) => {
    return axiosPrivate.delete(`${ASSET_URL}/employees/${id}`);
};

export const getDepartments = () => {
    return axiosPrivate.get(`${ASSET_URL}/departments`);
};
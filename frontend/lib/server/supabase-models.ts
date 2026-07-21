import { supabaseAdmin, supabase } from './supabase';

// User Model
export const Users = {
  async create(userData: any) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .insert([userData])
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async findByEmail(email: string) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select()
      .eq('email', email)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async findById(id: string) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select()
      .eq('id', id)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },
};

// Establishment Model
export const Establishments = {
  async findAll(filters?: any) {
    let query = supabaseAdmin.from('establishments').select();

    if (filters?.city) {
      query = query.ilike('city', `%${filters.city}%`);
    }
    if (filters?.type) {
      query = query.eq('type', filters.type);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async findById(id: string) {
    const { data, error } = await supabaseAdmin
      .from('establishments')
      .select()
      .eq('id', id)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async create(data: any) {
    const { data: result, error } = await supabaseAdmin
      .from('establishments')
      .insert([data])
      .select();
    if (error) throw error;
    return result?.[0];
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabaseAdmin
      .from('establishments')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },
};

// Room Model
export const Rooms = {
  async findByEstablishment(establishmentId: string) {
    const { data, error } = await supabaseAdmin
      .from('rooms')
      .select()
      .eq('establishment_id', establishmentId);
    if (error) throw error;
    return data;
  },

  async findById(id: string) {
    const { data, error } = await supabaseAdmin
      .from('rooms')
      .select()
      .eq('id', id)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async create(data: any) {
    const { data: result, error } = await supabaseAdmin
      .from('rooms')
      .insert([data])
      .select();
    if (error) throw error;
    return result?.[0];
  },
};

// Reservation Model
export const Reservations = {
  async findByUser(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('reservations')
      .select()
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async findById(id: string) {
    const { data, error } = await supabaseAdmin
      .from('reservations')
      .select()
      .eq('id', id)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async create(data: any) {
    const { data: result, error } = await supabaseAdmin
      .from('reservations')
      .insert([data])
      .select();
    if (error) throw error;
    return result?.[0];
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabaseAdmin
      .from('reservations')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },
};

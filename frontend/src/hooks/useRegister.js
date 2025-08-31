import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { register } from '../lib/api';

const useRegister = () => {

  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: register,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["authUser"] }),
  })
  return { error, isPending, Registermutation: mutate }
}

export default useRegister

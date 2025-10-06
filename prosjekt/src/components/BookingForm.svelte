<script>
  import { form, price, availability, bookCurrentFormWith } from '../stores/bookingStore.js';
  import Toast from './Toast.svelte';
  export let roomType = 'suite';

  let showToast = false;
  let toastType = 'success';
  let toastMessage = '';
  let isLoading = false;
  let showDetails = false;

  // Ikke skriv roomType inn i delt store; pass eksplisitt ved booking

  const todayStr = new Date().toISOString().slice(0,10);

  function validate() {
    if (!$form.name || $form.name.trim().length < 2) return 'Skriv et gyldig navn';
    if (!$form.nights || $form.nights <= 0) return 'Antall dager må være større enn 0';
    if (!$form.guests || $form.guests <= 0) return 'Antall personer må være større enn 0';
    if (!$form.startDate) return 'Velg en startdato';
    return null;
  }

  async function submit() {
    const localError = validate();
    if (localError) {
      toastType = 'error';
      toastMessage = localError;
      showToast = true;
      setTimeout(() => showToast = false, 2000);
      return;
    }
    const a = $availability;
    if (!a.ok) {
      toastType = 'error';
      toastMessage = a.reason || 'Ikke tilgjengelig';
      showToast = true;
      setTimeout(() => showToast = false, 2000);
      return;
    }
    isLoading = true;
    await new Promise(r => setTimeout(r, 450));
    const result = bookCurrentFormWith(roomType);
    isLoading = false;
    if (result && result.ok !== false) {
      toastType = 'success';
      toastMessage = 'Bestilling gjennomført!';
      showDetails = true;
      showToast = true;
      setTimeout(() => showToast = false, 1800);
    } else {
      toastType = 'error';
      toastMessage = result?.reason || 'Kunne ikke fullføre bestilling';
      showToast = true;
      setTimeout(() => showToast = false, 2000);
    }
  }
</script>

<div class="bookrom">
  <h1 class="booktittel">Book rom her</h1>
  <h3 class="booking">
    Vennligst skriv inn navnet ditt &nbsp;
    <input bind:value={$form.name} placeholder="Navn"> <br><br>
    Antall dager &nbsp;<input bind:value={$form.nights} type="number" style="width: 120px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    Antall personer &nbsp;<input bind:value={$form.guests} type="number" style="width:120px;">
    <br><br>Vennligst velg en startdato &nbsp;<input type="date" bind:value={$form.startDate} min={todayStr}>
    <button on:click={submit} disabled={!$availability.ok || isLoading}>{isLoading ? 'Bestiller...' : 'Bestill rom'}</button> <br>
    <p>
      {#if $form.startDate}
        Pris: {$price} kr
      {/if}
      {#if !$availability.ok && $form.startDate}
        <br>{$availability.reason}
      {/if}
    </p>

    {#if showDetails}
      <div class="details">
        <strong>Detaljer:</strong>
        <div>Navn: {$form.name}</div>
        <div>Romtype: {roomType}</div>
        <div>Dato: {$form.startDate}</div>
        <div>Nettter: {$form.nights}</div>
        <div>Personer: {$form.guests}</div>
      </div>
    {/if}
  </h3>
</div>

<Toast show={showToast} message={toastMessage} type={toastType} />

<style>
  .details {
    margin-top: 8px;
    padding: 8px 10px;
    border: 1px solid rgba(0,128,128,0.4);
    border-radius: 8px;
    display: inline-block;
  }
</style>



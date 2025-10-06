<script>
  export let message = '';
  export let type = 'info'; // 'success' | 'error' | 'info'
  export let show = false;

  const colors = {
    success: 'rgba(56, 142, 60, 0.95)',
    error: 'rgba(211, 47, 47, 0.95)',
    info: 'rgba(33, 150, 243, 0.95)'
  };
</script>

{#if show}
<div class="toast" style="background-color: {colors[type]}">
  {message}
  <slot />
  </div>
{/if}

<style>
  .toast {
    position: fixed;
    left: 50%;
    top: 20%;
    transform: translate(-50%, -50%);
    color: white;
    padding: 12px 16px;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    z-index: 9999;
    font-family: fantasy;
  }
</style>



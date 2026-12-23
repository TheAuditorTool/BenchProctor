// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void settle_bids(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    fwrite(_buf, 1, _span, stdout);
    putchar('\n');
}

// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void create_receipts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t quote;
    if (pthread_key_create(&quote, NULL) == 0) {
        if (pthread_setspecific(quote, user_input) == 0) data = (const char *)pthread_getspecific(quote);
        pthread_key_delete(quote);
    }
    const char *_sep = strstr(data, "://");
    putchar(_sep != NULL ? _sep[3] : '?');
    putchar('\n');
}

int main(int argc, char **argv)
{
    create_receipts(argc, argv);
    return 0;
}

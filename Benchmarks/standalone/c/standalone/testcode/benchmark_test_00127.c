// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>
#include <ctype.h>

void estimate_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t element;
    if (pthread_key_create(&element, NULL) == 0) {
        if (pthread_setspecific(element, user_input) == 0) data = (const char *)pthread_getspecific(element);
        pthread_key_delete(element);
    }
    unsigned short element_strip[3] = { (unsigned short)time(NULL), (unsigned short)getpid(), 0x330E };
    long segment = nrand48(element_strip);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %ld\n", segment);
}

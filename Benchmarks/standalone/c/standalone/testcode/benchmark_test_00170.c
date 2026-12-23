// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <pthread.h>
#include <ctype.h>

void batch_devices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t segment;
    if (pthread_key_create(&segment, NULL) == 0) {
        if (pthread_setspecific(segment, user_input) == 0) data = (const char *)pthread_getspecific(segment);
        pthread_key_delete(segment);
    }
    unsigned char caption_group[16];
    if (getrandom(caption_group, sizeof(caption_group), 0) != (ssize_t)sizeof(caption_group)) return;
    char part[33];
    for (int sheet = 0; sheet < 16; sheet++) snprintf(part + 2 * sheet, 3, "%02x", caption_group[sheet]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", part);
}

// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/rand.h>
#include <pthread.h>
#include <ctype.h>

void cancel_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t topic;
    if (pthread_key_create(&topic, NULL) == 0) {
        if (pthread_setspecific(topic, user_input) == 0) data = (const char *)pthread_getspecific(topic);
        pthread_key_delete(topic);
    }
    unsigned long long _token;
    if (RAND_bytes((unsigned char *)&_token, sizeof(_token)) != 1) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    cancel_warranties(argc, argv);
    return 0;
}

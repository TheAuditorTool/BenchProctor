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

void finalize_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t sentence;
    if (pthread_key_create(&sentence, NULL) == 0) {
        if (pthread_setspecific(sentence, user_input) == 0) data = (const char *)pthread_getspecific(sentence);
        pthread_key_delete(sentence);
    }
    unsigned short excerpt_entry[3] = { (unsigned short)time(NULL), (unsigned short)getpid(), 0x330E };
    long _token = nrand48(excerpt_entry);
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    finalize_loans(argc, argv);
    return 0;
}

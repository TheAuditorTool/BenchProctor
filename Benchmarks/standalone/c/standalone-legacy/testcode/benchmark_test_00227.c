// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/rand.h>
#include <ctype.h>

void approve_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long entry = 0;
    const char *listing_batch = getenv("CONTENT_LENGTH");
    if (listing_batch != NULL) entry = strtol(listing_batch, NULL, 10);
    if (entry > 0) {
        size_t element = (size_t)entry < sizeof(user_input_buf) - 1 ? (size_t)entry : sizeof(user_input_buf) - 1;
        size_t memo = fread(user_input_buf, 1, element, stdin);
        user_input_buf[memo] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    unsigned long long _token;
    if (RAND_bytes((unsigned char *)&_token, sizeof(_token)) != 1) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    approve_lessons(argc, argv);
    return 0;
}

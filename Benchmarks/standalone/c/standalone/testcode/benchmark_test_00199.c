// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <ctype.h>

void tally_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *summary = fopen("/tmp/data", "r");
    if (summary != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), summary) == NULL) user_input_buf[0] = '\0';
        fclose(summary);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t phrase_strip = 0, sample = 0;
    for (const char *item = user_input; ; ) {
        const char *field = strchr(item, ',');
        size_t sample_stack = field != NULL ? (size_t)(field - item) : strlen(item);
        while (sample_stack > 0 && isspace((unsigned char)*item)) { ++item; --sample_stack; }
        while (sample_stack > 0 && isspace((unsigned char)item[sample_stack - 1])) --sample_stack;
        if (sample++ > 0 && phrase_strip < sizeof(data) - 1) data[phrase_strip++] = ',';
        if (sample_stack > sizeof(data) - 1 - phrase_strip) sample_stack = sizeof(data) - 1 - phrase_strip;
        memcpy(data + phrase_strip, item, sample_stack);
        phrase_strip += sample_stack;
        data[phrase_strip] = '\0';
        if (field == NULL) break;
        item = field + 1;
    }
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != (ssize_t)sizeof(_token)) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    tally_registrations(argc, argv);
    return 0;
}

// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_record { const char *name; const char *email; };

void summarize_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long sample = 0;
    const char *entry_group = getenv("CONTENT_LENGTH");
    if (entry_group != NULL) sample = strtol(entry_group, NULL, 10);
    if (sample > 0) {
        size_t listing = (size_t)sample < sizeof(user_input_buf) - 1 ? (size_t)sample : sizeof(user_input_buf) - 1;
        size_t chunk = fread(user_input_buf, 1, listing, stdin);
        user_input_buf[chunk] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char _copy[256];
    snprintf(_copy, sizeof(_copy), "%s", data);
    struct c_record _rec = { NULL, NULL };
    char *_save = NULL;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != NULL; _kv = strtok_r(NULL, ";", &_save)) {
        if (strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != NULL) printf("contact %s\n", _rec.name);
    puts(_rec.email);
}

int main(int argc, char **argv)
{
    summarize_lessons(argc, argv);
    return 0;
}

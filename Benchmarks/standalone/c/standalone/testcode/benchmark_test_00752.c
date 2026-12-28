// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

struct c_record { const char *name; const char *email; };

void submit_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t caption = 0, notice_unit = 0;
    for (const char *chunk = user_input; ; ) {
        const char *quote = strchr(chunk, ',');
        size_t posting = quote != NULL ? (size_t)(quote - chunk) : strlen(chunk);
        while (posting > 0 && isspace((unsigned char)*chunk)) { ++chunk; --posting; }
        while (posting > 0 && isspace((unsigned char)chunk[posting - 1])) --posting;
        if (notice_unit++ > 0 && caption < sizeof(data) - 1) data[caption++] = ',';
        if (posting > sizeof(data) - 1 - caption) posting = sizeof(data) - 1 - caption;
        memcpy(data + caption, chunk, posting);
        caption += posting;
        data[caption] = '\0';
        if (quote == NULL) break;
        chunk = quote + 1;
    }
    char _copy[256];
    snprintf(_copy, sizeof(_copy), "%s", data);
    struct c_record _rec = { NULL, NULL };
    char *_save = NULL;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != NULL; _kv = strtok_r(NULL, ";", &_save)) {
        if (strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != NULL) printf("contact %s\n", _rec.name);
    puts(_rec.email != NULL ? _rec.email : "(no email)");
}

int main(int argc, char **argv)
{
    submit_pledges(argc, argv);
    return 0;
}

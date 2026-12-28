// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void track_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *sample = fopen("/tmp/data", "r");
    if (sample != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), sample) == NULL) user_input_buf[0] = '\0';
        fclose(sample);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t note_field = 0, text = 0;
    for (const char *item = user_input; ; ) {
        const char *field = strchr(item, ',');
        size_t outline_slip = field != NULL ? (size_t)(field - item) : strlen(item);
        while (outline_slip > 0 && isspace((unsigned char)*item)) { ++item; --outline_slip; }
        while (outline_slip > 0 && isspace((unsigned char)item[outline_slip - 1])) --outline_slip;
        if (text++ > 0 && note_field < sizeof(data) - 1) data[note_field++] = ',';
        if (outline_slip > sizeof(data) - 1 - note_field) outline_slip = sizeof(data) - 1 - note_field;
        memcpy(data + note_field, item, outline_slip);
        note_field += outline_slip;
        data[note_field] = '\0';
        if (field == NULL) break;
        item = field + 1;
    }
    unsigned int summary = (unsigned int)time(NULL);
    int _token = rand_r(&summary);
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    track_suppliers(argc, argv);
    return 0;
}

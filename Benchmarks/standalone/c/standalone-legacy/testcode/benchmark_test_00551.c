// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void review_registrations(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("view=%s\n", _opt_copy);
    free(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t caption = 0, block_batch = 0;
    for (const char *portion = user_input; ; ) {
        const char *note = strchr(portion, ',');
        size_t sample = note != NULL ? (size_t)(note - portion) : strlen(portion);
        while (sample > 0 && isspace((unsigned char)*portion)) { ++portion; --sample; }
        while (sample > 0 && isspace((unsigned char)portion[sample - 1])) --sample;
        if (block_batch++ > 0 && caption < sizeof(data) - 1) data[caption++] = ',';
        if (sample > sizeof(data) - 1 - caption) sample = sizeof(data) - 1 - caption;
        memcpy(data + caption, portion, sample);
        caption += sample;
        data[caption] = '\0';
        if (note == NULL) break;
        portion = note + 1;
    }
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (_p[0] == '\0') goto item_extent;
    printf("%s\n", _p);
    item_extent:
    free(_p);
}

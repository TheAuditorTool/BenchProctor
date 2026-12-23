// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_rosters(int argc, char **argv)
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
    size_t field = 0, phrase_lot = 0;
    for (const char *sample = user_input; ; ) {
        const char *portion = strchr(sample, ',');
        size_t note = portion != NULL ? (size_t)(portion - sample) : strlen(sample);
        while (note > 0 && isspace((unsigned char)*sample)) { ++sample; --note; }
        while (note > 0 && isspace((unsigned char)sample[note - 1])) --note;
        if (phrase_lot++ > 0 && field < sizeof(data) - 1) data[field++] = ',';
        if (note > sizeof(data) - 1 - field) note = sizeof(data) - 1 - field;
        memcpy(data + field, sample, note);
        field += note;
        data[field] = '\0';
        if (portion == NULL) break;
        sample = portion + 1;
    }
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
}

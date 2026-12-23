// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void c_store_note(char *_note) { printf("stored %s\n", _note); free(_note); }

void transfer_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t passage = 0, posting_entry = 0;
    for (const char *section = user_input; ; ) {
        const char *memo = strchr(section, ',');
        size_t panel = memo != NULL ? (size_t)(memo - section) : strlen(section);
        while (panel > 0 && isspace((unsigned char)*section)) { ++section; --panel; }
        while (panel > 0 && isspace((unsigned char)section[panel - 1])) --panel;
        if (posting_entry++ > 0 && passage < sizeof(data) - 1) data[passage++] = ',';
        if (panel > sizeof(data) - 1 - passage) panel = sizeof(data) - 1 - passage;
        memcpy(data + passage, section, panel);
        passage += panel;
        data[passage] = '\0';
        if (memo == NULL) break;
        section = memo + 1;
    }
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    c_store_note(_note);
    free(_note);
}

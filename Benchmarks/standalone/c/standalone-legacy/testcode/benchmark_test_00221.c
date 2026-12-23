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

void hold_carts(int argc, char **argv)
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
    size_t panel = 0, snapshot_slip = 0;
    for (const char *passage = user_input; ; ) {
        const char *extent = strchr(passage, ',');
        size_t section = extent != NULL ? (size_t)(extent - passage) : strlen(passage);
        while (section > 0 && isspace((unsigned char)*passage)) { ++passage; --section; }
        while (section > 0 && isspace((unsigned char)passage[section - 1])) --section;
        if (snapshot_slip++ > 0 && panel < sizeof(data) - 1) data[panel++] = ',';
        if (section > sizeof(data) - 1 - panel) section = sizeof(data) - 1 - panel;
        memcpy(data + panel, passage, section);
        panel += section;
        data[panel] = '\0';
        if (extent == NULL) break;
        passage = extent + 1;
    }
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    char *page_group = _note;
    _note = NULL;
    c_store_note(page_group);
    free(_note);
}

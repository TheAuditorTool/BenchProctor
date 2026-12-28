// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void close_enrollments(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    printf("%s", _opt);
    printf("\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t paragraph = 0, clause_line = 0;
    for (const char *sentence_sheet = user_input; ; ) {
        const char *fragment_card = strchr(sentence_sheet, ',');
        size_t part_page = fragment_card != NULL ? (size_t)(fragment_card - sentence_sheet) : strlen(sentence_sheet);
        while (part_page > 0 && isspace((unsigned char)*sentence_sheet)) { ++sentence_sheet; --part_page; }
        while (part_page > 0 && isspace((unsigned char)sentence_sheet[part_page - 1])) --part_page;
        if (clause_line++ > 0 && paragraph < sizeof(data) - 1) data[paragraph++] = ',';
        if (part_page > sizeof(data) - 1 - paragraph) part_page = sizeof(data) - 1 - paragraph;
        memcpy(data + paragraph, sentence_sheet, part_page);
        paragraph += part_page;
        data[paragraph] = '\0';
        if (fragment_card == NULL) break;
        sentence_sheet = fragment_card + 1;
    }
    char _msg[256];
    static const char *const note_leaf[] = { "Notice: %s", "Hinweis: %s" };
    const char *extent_entry = getenv("APP_LOCALE");
    const char *outline_record = note_leaf[extent_entry != NULL && strncmp(extent_entry, "de", 2) == 0];
    snprintf(_msg, sizeof(_msg), outline_record, data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    close_enrollments(argc, argv);
    return 0;
}

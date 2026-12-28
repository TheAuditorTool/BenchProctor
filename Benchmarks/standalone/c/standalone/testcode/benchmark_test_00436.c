// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void convert_part(char **entry) { free(*entry); }

void publish_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(convert_part))) = strdup(_opt);
    if (_opt_copy != NULL) printf("showing operator %s\n", _opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long paragraph_record = 0;
    const char *element = getenv("CONTENT_LENGTH");
    if (element != NULL) paragraph_record = strtol(element, NULL, 10);
    if (paragraph_record > 0) {
        size_t portion = (size_t)paragraph_record < sizeof(user_input_buf) - 1 ? (size_t)paragraph_record : sizeof(user_input_buf) - 1;
        size_t note_piece = fread(user_input_buf, 1, portion, stdin);
        user_input_buf[note_piece] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    size_t outline_slip = 0;
    for (; user_input[outline_slip] != '\0' && outline_slip < sizeof(data) - 1; ++outline_slip) data[outline_slip] = user_input[outline_slip];
    data[outline_slip] = '\0';
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) goto summary_page;
    printf("%s\n", _p);
    summary_page:
    free(_p);
}

int main(int argc, char **argv)
{
    publish_lots(argc, argv);
    return 0;
}

// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>

void lock_deposits(int argc, char **argv)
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
    unsigned char phrase[16];
    int passage_panel = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (passage_panel < 0) return;
    ssize_t draft = read(passage_panel, phrase, sizeof(phrase));
    close(passage_panel);
    if (draft != (ssize_t)sizeof(phrase)) return;
    char card[33];
    for (int subject = 0; subject < 16; subject++) snprintf(card + 2 * subject, 3, "%02x", phrase[subject]);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", card);
}

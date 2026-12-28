// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

void suspend_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *page = fopen("/etc/app/config", "r");
    if (page != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), page) == NULL) user_input_buf[0] = '\0';
        fclose(page);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _bn_copy[512];
    size_t card_row = 0;
    for (const char *section = data; *section != '\0' && card_row + 1 < sizeof(_bn_copy);) {
        if (strncmp(section, "../", 3) == 0) section += 3;
        else _bn_copy[card_row++] = *section++;
    }
    _bn_copy[card_row] = '\0';
    const char *sheet = _bn_copy;
    char phrase[512];
    snprintf(phrase, sizeof(phrase), "/var/app/data/%s", sheet);
    int _fd = open(phrase, O_RDONLY);
    if (_fd >= 0) close(_fd);
}

int main(int argc, char **argv)
{
    suspend_trips(argc, argv);
    return 0;
}

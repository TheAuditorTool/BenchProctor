CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = annotate_statement.cpp archive_index.cpp compact_roster.cpp fetch_profile.cpp ledger_post.cpp server_main.cpp validate_schedule.cpp verify_index.cpp verify_threshold.cpp
TARGET  = ledger_post

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

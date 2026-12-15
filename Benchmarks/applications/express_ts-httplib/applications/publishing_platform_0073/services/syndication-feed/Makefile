CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_batch.cpp build_checkpoint.cpp fetch_record.cpp format_record.cpp load_roster.cpp server_main.cpp syndication_push.cpp verify_header.cpp verify_taxonomy.cpp
TARGET  = syndication_push

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

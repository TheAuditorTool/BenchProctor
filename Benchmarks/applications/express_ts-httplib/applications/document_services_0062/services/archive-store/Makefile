CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp archive_store.cpp format_schedule.cpp load_checkpoint.cpp prune_digest.cpp publish_schedule.cpp publish_window.cpp server_main.cpp summarize_snapshot.cpp
TARGET  = archive_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

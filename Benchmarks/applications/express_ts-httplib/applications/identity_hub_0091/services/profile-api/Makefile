CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_threshold.cpp export_digest.cpp export_token.cpp load_threshold.cpp profile_update.cpp reconcile_roster.cpp render_checkpoint.cpp server_main.cpp summarize_snapshot.cpp
TARGET  = profile_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

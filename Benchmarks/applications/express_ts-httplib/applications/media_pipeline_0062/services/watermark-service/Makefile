CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp compact_roster.cpp resolve_bundle.cpp rotate_bundle.cpp server_main.cpp summarize_checkpoint.cpp summarize_summary.cpp summarize_threshold.cpp watermark_apply.cpp
TARGET  = watermark_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

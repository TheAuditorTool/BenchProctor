CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_header.cpp app_db.cpp enrich_mandate.cpp enrich_snapshot.cpp export_digest.cpp fx_convert.cpp publish_roster.cpp render_threshold.cpp resolve_profile.cpp server_main.cpp
TARGET  = fx_convert

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

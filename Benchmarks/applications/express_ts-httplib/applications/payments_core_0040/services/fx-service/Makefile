CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_snapshot.cpp archive_threshold.cpp build_report.cpp format_digest.cpp fx_convert.cpp httplib_impl.cpp normalize_header.cpp normalize_record.cpp server_main.cpp
TARGET  = fx_convert

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

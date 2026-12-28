CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = annotate_index.cpp format_header.cpp merge_config.cpp reconcile_record.cpp render_bundle.cpp render_header.cpp revision_save.cpp server_main.cpp
TARGET  = revision_save

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

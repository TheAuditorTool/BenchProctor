CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_digest.cpp audit_manifest.cpp build_digest.cpp load_roster.cpp mandate_register.cpp reconcile_bundle.cpp reconcile_header.cpp render_config.cpp server_main.cpp
TARGET  = mandate_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean

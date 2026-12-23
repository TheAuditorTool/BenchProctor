# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class TransferProjects < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/projects/transfer" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    outline = ->(sample_panel) { sample_panel.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = outline.call(user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    send_file("/var/app/data/" + data.to_s)
  end
end

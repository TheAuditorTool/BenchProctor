# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ArchiveAssets < Sinatra::Base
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
  post "/assets/archive" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    unless data =~ /\A[a-zA-Z0-9_.%]+/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    page = `whois -- #{data}`
    content_type :json
    JSON.generate({ record: page })
  end
end

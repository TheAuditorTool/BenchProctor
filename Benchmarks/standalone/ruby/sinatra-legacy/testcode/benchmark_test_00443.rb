# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CreateTenants < Sinatra::Base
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
  post "/tenants/create" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    File.rename("/var/app/uploads/incoming.tmp", "/var/app/data/" + processed.to_s)
    content_type :json
    JSON.generate({ moved: true })
  end
end

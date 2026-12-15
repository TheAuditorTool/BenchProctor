# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReviewMemberships < Sinatra::Base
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
  post "/memberships/review" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    $stderr.puts("action=" + processed.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end

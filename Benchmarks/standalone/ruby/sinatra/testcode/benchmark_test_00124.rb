# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class EstimatePlans < Sinatra::Base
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
  post "/plans/estimate" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    section = -> { user_input.to_s.strip }
    data = section.call
    peer_field_value = (request.env["HTTP_X_VIEW"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    text_stack = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.%\-]+\z/) }
    unless text_stack.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    $stderr.puts("action=" + data.to_s)
    content_type :json
    JSON.generate({ view: peer_field_value, logged: true })
  end
end

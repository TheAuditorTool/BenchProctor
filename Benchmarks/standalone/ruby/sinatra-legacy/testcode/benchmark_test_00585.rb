# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RestorePickups < Sinatra::Base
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
  post "/pickups/restore" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    heading = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case heading
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    hasher = OpenSSL::Digest.new("MD5")
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end

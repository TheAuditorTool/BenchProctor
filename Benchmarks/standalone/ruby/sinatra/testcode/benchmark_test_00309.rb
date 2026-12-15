# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class AssignWishlists < Sinatra::Base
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
  post "/" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    kind = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case kind
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict" }, ""
  end
end

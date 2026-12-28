# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RestoreReturns < Sinatra::Base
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
  post Mustermann.new("/returns/restore") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    paragraph = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case paragraph
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.env["HTTP_X_NEXT"] || "home").to_s
    caption_part = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    sheet = caption_part.fetch(peer_field_value.to_s, "/")
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    redirect data
    content_type :json
    JSON.generate({ status: "ok", next: sheet })
  end
end

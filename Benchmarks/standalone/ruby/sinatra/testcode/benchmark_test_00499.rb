# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ExtendPrescriptions < Sinatra::Base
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
  post "/prescriptions/extend" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    target_uri = URI.parse(user_input.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\Ahttps?:\/\/(api\.intra\.net|cdn\.railscdn\.org).*\z/) && target_uri.userinfo.nil? && !user_input.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    redirect user_input
    content_type :json
    JSON.generate({ status: "ok" })
  end
end

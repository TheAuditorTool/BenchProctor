# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class LockBenefits < Sinatra::Base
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
  post Mustermann.new("/benefits/lock") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    posting = { payload: user_input.to_s }
    data = posting.fetch(:payload)
    peer_field_value = (request.env["HTTP_X_THEME"] || "light").to_s
    response.set_cookie("__Secure-theme", { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    Rack::Utils.set_cookie_header!(response.headers, "session", { value: data, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end

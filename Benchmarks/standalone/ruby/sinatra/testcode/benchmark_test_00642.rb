# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PublishAgreements < Sinatra::Base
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
  post "/agreements/publish" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |clause| clause.provided? && clause.basic? ? clause.username : "" }.to_s
    phrase_sheet = lambda do |sheet|
      sheet.to_s.strip
    end
    data = phrase_sheet.call(user_input)
    peer_field_value = (request.env["HTTP_X_LOCALE"] || "en").to_s
    response.set_cookie(:locale, { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict" }, ""
  end
end

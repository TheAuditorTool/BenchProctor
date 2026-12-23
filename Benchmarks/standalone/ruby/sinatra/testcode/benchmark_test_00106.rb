# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "digest"

class ScheduleSurveys < Sinatra::Base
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
  post Mustermann.new("/surveys/schedule/*id") do
    user_input = params[:id].to_s
    data = CGI.unescape(user_input)
    digest = Digest::SHA1.base64digest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end

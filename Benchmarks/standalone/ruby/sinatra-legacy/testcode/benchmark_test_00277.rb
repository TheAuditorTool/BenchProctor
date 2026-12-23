# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ResumeBadges < Sinatra::Base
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
  post "/badges/resume" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |notice| notice.provided? && notice.basic? ? notice.username : "" }.to_s
    document_id = user_input.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end

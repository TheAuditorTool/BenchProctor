# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReviewQuotes < Sinatra::Base
  enable :sessions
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
  post "/quotes/review" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |listing| listing.provided? && listing.basic? ? listing.username : "" }.to_s
    entry_stack = Array(session[:owned_records])
    draft = user_input.to_s.strip
    unless draft.match?(/\A\d+\z/) && draft.to_i < entry_stack.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    field = entry_stack[draft.to_i].to_s
    document_id = field.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end

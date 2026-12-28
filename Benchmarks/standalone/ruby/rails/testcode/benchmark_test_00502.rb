# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "redcarpet"

class PinKitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_kits
    user_input = request.body.read
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = request.headers["X-Heading"].to_s
    unless peer_field_value.empty?
      peer_processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(peer_field_value)
      render html: peer_processed.html_safe
      return
    end
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    render html: ("<div>" + data + "</div>").html_safe
  end
end

# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "redcarpet"

class ApproveGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_grants
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(data)
    send_data("<div>" + processed + "</div>", type: "text/html", disposition: "inline")
  end
end

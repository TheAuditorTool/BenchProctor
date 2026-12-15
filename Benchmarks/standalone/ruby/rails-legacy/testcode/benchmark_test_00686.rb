# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "sanitize"

class DuplicateOrdersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_orders
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Sanitize.fragment(caption, Sanitize::Config::BASIC).html_safe
      return
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    send_data("<div>" + processed + "</div>", type: "text/html", disposition: "inline")
  end
end

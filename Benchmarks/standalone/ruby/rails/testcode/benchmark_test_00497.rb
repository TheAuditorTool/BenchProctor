# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi/escape"
require "nokogiri"

class ReopenReceiptsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_receipts
    user_input = (params[:item] || {})[:value].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    processed = CGI.escapeHTML(data)
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + processed.to_s + "</section>")
    render html: (fragment.to_html).html_safe
  end
end

# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "sanitize"
require "stringio"

class HoldMembershipsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_memberships
    user_input = request.headers["X-Forwarded-For"].to_s
    data = user_input ? user_input : ''
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Sanitize.fragment(caption, Sanitize::Config::BASIC).html_safe
      return
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end
end

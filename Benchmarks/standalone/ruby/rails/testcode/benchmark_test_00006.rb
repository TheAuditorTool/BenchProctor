# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "sanitize"
require "stringio"

class SettleLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_lessons
    user_input = params[:id].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end
end

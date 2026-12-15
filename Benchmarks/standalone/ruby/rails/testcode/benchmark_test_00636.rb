# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "stringio"

class PauseRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_registrations
    user_input = request.body.read
    data = Base64.decode64(user_input)
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    render html: (page.string).html_safe
  end
end

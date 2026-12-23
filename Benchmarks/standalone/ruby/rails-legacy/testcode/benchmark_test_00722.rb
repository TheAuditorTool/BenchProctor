# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyProgramsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_programs
    user_input = request.host.to_s
    data = user_input ? user_input : ''
    peer_field_value = (request.headers["X-Layout"] || "wide").to_s
    cookies["__Host-layout"] = { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax }
    cookies[:session] = { value: data, secure: true, httponly: true, same_site: :strict }
    render json: { status: "ok" }
  end
end

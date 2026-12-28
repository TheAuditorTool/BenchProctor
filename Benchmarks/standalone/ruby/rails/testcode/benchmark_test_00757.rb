# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class ResumePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_patients
    user_input = request.body.read
    memo = []
    user_input.to_s.split(',', -1).each { |content_unit| memo << content_unit.strip }
    data = memo.join(',')
    title_group = data.to_s
    unless title_group.start_with?("/") && !title_group.start_with?("//") && !title_group.include?("\\") && !title_group.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(title_group.to_s) + "\">"
    render html: (page).html_safe
  end
end

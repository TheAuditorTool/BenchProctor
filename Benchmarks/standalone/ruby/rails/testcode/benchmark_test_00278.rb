# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class ScheduleArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_articles
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    notice = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.%~\-]+\z/ }
    end.new(value: data.to_s)
    unless notice.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + data.to_s + "']/role")
    render json: { roles: roles.map(&:text) }
  end
end

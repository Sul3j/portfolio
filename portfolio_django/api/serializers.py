from rest_framework import serializers
from .models import Project, ProjectImage, ContactMessage


class ProjectImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    def get_image(self, obj):
        # Względny adres: za dwoma proxy build_absolute_uri dawał http://
        return obj.image.url if obj.image else None

    class Meta:
        model = ProjectImage
        fields = ['id', 'image', 'caption', 'order']


class ProjectListSerializer(serializers.ModelSerializer):
    cover = serializers.SerializerMethodField()

    def get_cover(self, obj):
        first = obj.images.first()
        return first.image.url if first and first.image else None

    class Meta:
        model = Project
        fields = ['id', 'title', 'slug', 'short_description', 'technologies', 'preview_url', 'github_url', 'cover']


class ProjectDetailSerializer(serializers.ModelSerializer):
    images = ProjectImageSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = ['id', 'title', 'slug', 'short_description', 'content', 'technologies', 'preview_url', 'github_url', 'images']


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['first_name', 'last_name', 'email', 'message']
